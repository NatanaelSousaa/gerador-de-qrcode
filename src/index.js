import prompt from 'prompt';

import mainPrompt from "./prompts/prompt-main.js"
import chalk from 'chalk';
import creatQRCode from './services/qr-code/creat.js';

async function main() {
    prompt.get(mainPrompt, async (err, choose) => {
        if(choose.select == 1) await creatQRCode();
        if(choose.select == 2) console.log(chalk.black.italic.bgBlue("Você escolheu o PassWord"));

    });

    prompt.start();

}

main();