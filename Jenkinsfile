pipeline {
    agent any

    // 1. वेळापत्रक (दररोज रात्री १०:३० वाजता आपोआप चालण्यासाठी)
    triggers {
        cron('30 22 * * 1-7')
    }

    // 2. सर्व टप्पे (Stages)
    stages {
        stage('Checkout Code') {
            steps {
                // GitHub वरून लेटेस्ट कोड घेणे
                git branch: 'master', url: 'https://github.com'
            }
        }

        stage('Install Dependencies') {
            steps {
                // आवश्यक पॅकेजेस आणि ब्राउझर इन्स्टॉल करणे
                bat 'call npm install'
                bat 'call npx playwright install'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                // सर्व API आणि UI टेस्ट्स चालवणे
                bat 'call npx playwright test'
            }
        }
    }

    // 3. टेस्ट संपल्यावर रिपोर्ट आणि ईमेल पाठवणे (Post Actions)
    post {
        always {
            // HTML Report Jenkins मध्ये जोडणे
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
