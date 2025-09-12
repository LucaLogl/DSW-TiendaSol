
export class ErrorNotPermitted extends Error {

    constructor(message) {
        super(message);
        this.status = 403;
    }
}