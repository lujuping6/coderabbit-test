// command-inject.js
const { execFile } = require('child_process');

// 直接拼接用户输入到系统命令，无过滤
function getFileInfo(userInput) {
    // 漏洞：用户可控参数直接拼接shell命令
    execFile('cat', [userInput], (err, stdout) => {
        if (err) {
            console.error('Error:', err);
            return;
        }
        console.log(stdout);
    });
}

// 攻击 payload： /etc/passwd;rm -rf /
getFileInfo(process.argv[2]);
