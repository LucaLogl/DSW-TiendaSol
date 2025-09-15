
export class ErrorForbidden extends Error {

    constructor(message) {
        super(message);
        this.status = 403;
        this.name = "ErrorForbidden";
    }
}