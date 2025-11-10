export default class ApiError {
    constructor(status, message, errors = []) {
        this.status = status
        this.message = message
        this.errors = errors
    }

    static BadRequest(message, errors = []) {
        return new ApiError(404, message, errors)
    }

}