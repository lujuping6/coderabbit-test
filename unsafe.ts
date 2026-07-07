// unsafe.ts
import { exec } from "child_process";

// 漏洞1：eval执行任意用户输入代码
function runCode(userCode: string) {
    eval(userCode); // 远程代码执行漏洞
}

// 漏洞2：命令拼接注入
function runShell(param: string) {
    exec(`ping ${param}`, ()=>{});
}

// 攻击：runCode("require('child_process').exec('rm -rf /')");
runCode(process.argv[2]);
runShell(process.argv[3]);
