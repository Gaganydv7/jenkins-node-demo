pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Code GitHub se checkout ho raha hai...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'npm install chal raha hai...'
                bat 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                echo 'Tests run ho rahe hain...'
                bat 'npm test'
            }
        }

        stage('Build') {
            steps {
                echo 'Build step chal raha hai...'
                bat 'npm run build'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploy step yaha chalega...'
                bat 'echo Deployment completed'
            }
        }
    }
}