pipeline {
    agent any

    environment {
        VITE_APP_VERSION = "1.0.$BUILD_ID"
        APP_NAME = 'jenkinstutorialapp'
        AWS_ECS_CLUSTER = 'JenkinsTutorialApp-Cluster-Prod'
        AWS_ECS_SERVICE_PROD = 'JenkinsTutorialApp-Service-Prod'
        AWS_ECS_TD_PROD = 'JenkinsTutorialApp-TaskDefinition-Prod'
    }

    stages {
        stage('Build') {
            agent {
                docker {
                    image 'my-playwright'
                    reuseNode true
                }
            }
            steps {
                sh '''
                    ls -la
                    node --version
                    npm --version
                    npm ci
                    npm run build
                    ls -la
                '''
            }
        }
        stage('Tests') {
            parallel {
                stage('Unit Test') {
                    agent {
                        docker {
                            image 'my-playwright'
                            reuseNode true
                        }
                    }
                    steps {
                        echo "Test stage"
                        sh '''
                            test -f dist/index.html
                            npm test
                        '''
                    }
                    post {
                        always {
                            junit 'test-results/junit.xml'
                        }
                    }
                }
                stage('E2E') {
                    agent {
                        docker {
                            image 'my-playwright'
                            reuseNode true
                        }
                    }
                    steps {
                        sh '''
                            serve -s dist -l 3000 &
                            sleep 5
                            CI_ENVIRONMENT_URL=http://127.0.0.1:3000 npx playwright test
                        '''
                    }
                    post {
                        always {
                            publishHTML([allowMissing: false, alwaysLinkToLastBuild: false, icon: '', keepAll: false, reportDir: 'playwright-report', reportFiles: 'index.html', reportName: 'Playwright HTML Report', reportTitles: '', useWrapperFileDirectly: true])
                        }
                    }
                }
            }
        }
        stage('Build Docker image') {
            agent {
                docker {
                    image 'my-aws-cli'
                    reuseNode true
                    args "-u root -v /var/run/docker.sock:/var/run/docker.sock --entrypoint=''"
                }
            }
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'my-aws',
                        usernameVariable: 'AWS_ACCESS_KEY_ID',
                        passwordVariable: 'AWS_SECRET_ACCESS_KEY'
                    ),
                    string(
                        credentialsId: 'aws-docker-registry',
                        variable: 'AWS_DOCKER_REGISTRY'
                    ),
                    string(
                        credentialsId: 'aws-default-region',
                        variable: 'AWS_DEFAULT_REGION'
                    )
                ]) {
                    sh '''
                        docker build -t $AWS_DOCKER_REGISTRY/$APP_NAME:$VITE_APP_VERSION .
                        aws ecr get-login-password | docker login --username AWS --password-stdin $AWS_DOCKER_REGISTRY
                        docker push $AWS_DOCKER_REGISTRY/$APP_NAME:$VITE_APP_VERSION
                    '''
                }
            }
        }
        stage('Deploy to AWS') {
            agent {
                docker {
                    image 'my-aws-cli'
                    reuseNode true
                    args "--entrypoint=''"
                }
            }
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'my-aws',
                        usernameVariable: 'AWS_ACCESS_KEY_ID',
                        passwordVariable: 'AWS_SECRET_ACCESS_KEY'
                    ),
                    string(
                        credentialsId: 'aws-docker-registry',
                        variable: 'AWS_DOCKER_REGISTRY'
                    ),
                    string(
                        credentialsId: 'aws-default-region',
                        variable: 'AWS_DEFAULT_REGION'
                    ),
                    string(
                        credentialsId: 'aws-ecs-execution-role-arn',
                        variable: 'AWS_ECS_EXECUTION_ROLE_ARN'
                    )
                ]) {
                    sh '''
                        aws --version
                        sed -e "s|#DOCKER_REGISTRY#|$AWS_DOCKER_REGISTRY|g" \
                            -e "s|#APP_NAME#|$APP_NAME|g" \
                            -e "s|#APP_VERSION#|$VITE_APP_VERSION|g" \
                            -e "s|#EXECUTION_ROLE_ARN#|$AWS_ECS_EXECUTION_ROLE_ARN|g" \
                            aws/task-definition-prod.json > /tmp/task-definition-prod.json
                        LATEST_TD_REVISION=$(aws ecs register-task-definition --cli-input-json file:///tmp/task-definition-prod.json --query 'taskDefinition.revision' --output text)
                        aws ecs update-service --cluster $AWS_ECS_CLUSTER --service $AWS_ECS_SERVICE_PROD --task-definition $AWS_ECS_TD_PROD:$LATEST_TD_REVISION
                        aws ecs wait services-stable --cluster $AWS_ECS_CLUSTER --services $AWS_ECS_SERVICE_PROD
                    '''
                }
            }
        }
    }
}