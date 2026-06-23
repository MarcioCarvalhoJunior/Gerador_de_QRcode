// Regex: é um padrão de mat de texto. usado para validar e encontrar textos. é quase uma linguagem aparte.
import prompt from "prompt";

import prompt_schema_main from "./prompts_schema/prompt_schema_main.js";

import createQrCode from "./services/qr_code/create.js";
import createPassword from "./services/password/create.js";

async function main( ) {
    prompt.get(prompt_schema_main, async (err, choose) => {

        if(err) console.log(err);

        if(choose.select == 1) await createQrCode();
        if(choose.select == 2) await createPassword();
    });

    prompt.start();
}

main();
