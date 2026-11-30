
pipeline {
    agent any

    environment {
        PATH = "/home/avhan/.nvm/versions/node/v23.6.0/bin:${env.PATH}"
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Source code checked out from GitHub'
            }
        }

        stage('Environment Check') {
            steps {
                sh 'node --version'
                sh 'npm --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Production Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Verify Build') {
            steps {
                sh 'ls -lah dist'
                sh 'test -d dist'
            }
        }
    }
}
