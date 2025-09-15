export class ErrorConflict extends Error {

    constructor(message) {
        super(message)
        this.status = 409;

    }
}