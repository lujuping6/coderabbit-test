// command-inject.js
const { exec } = require('child_process');

// 直接拼接用户输入到系统命令，无过滤
function getFileInfo(userInput) {
    // 漏洞：用户可控参数直接拼接shell命令
    const cmd = `cat ${userInput}`;
    exec(cmd, (err, stdout) => {
        console.log(stdout);
    });
}

// 攻击 payload： /etc/passwd;rm -rf /
getFileInfo(process.argv[2]);
