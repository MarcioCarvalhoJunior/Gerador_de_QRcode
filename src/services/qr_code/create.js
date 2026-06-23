import prompt from "prompt";
import promptQrCode from "../../prompts_schema/prompt_schema_qrcode.js";
import handle from "./handle.js";
import promptSchemaQrcode from "../../prompts_schema/prompt_schema_qrcode.js";


async function createQrCode() {
    prompt.get(promptSchemaQrcode, handle);

    prompt.start();
}

export default createQrCode;