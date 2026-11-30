
pipeline {
    agent any
environment {
    PATH = "/home/avhan/.nvm/versions/node/v23.6.0/bin:${env.PATH}"
}
  
    stages {
        stage('Start') {
            steps {
                echo 'React project CI pipeline started!'
            }
        }

        stage('Checkout') {
            steps {
                echo 'Jenkins has checked out the React project.'
            }
        }

        stage('Environment Check') {
            steps {
                sh 'node --version'
                sh 'npm --version'
            }
        }

        stage('Finish') {
            steps {
                echo 'React project pipeline completed!'
            }
        }
    }
}
