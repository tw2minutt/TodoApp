import { AuthPayload } from "./auth.type.js";

declare global {
    namespace Express {
        interface Request {
            user?: AuthPayload;
        }
    }
}

export {};