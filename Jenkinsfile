pipeline {
    agent any

    triggers {
        cron('30 22 * * 1-7')
    }

    stages {
        stage('Checkout Code') {
            steps {
                // इथे पूर्ण GitHub लिंक असणे आवश्यक आहे
                git branch: 'master', url: 'https://github.com/Amol0015/shammi.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'call npm install'
                bat 'call npx playwright install'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'call npx playwright test'
            }
        }
    }

    post {
        always {
            publishHTML(target: [
                allowMissing: false,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Pipeline Report'
            ])
        }
        failure {
            echo 'काही टेस्ट्स FAIL झाल्या आहेत! कृपया रिपोर्ट तपासा.'
        }
        success {
            echo 'सर्व टेस्ट्स PASS झाल्या आहेत!'
        }
    }
}
