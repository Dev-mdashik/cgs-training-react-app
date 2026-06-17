export const getMethod = () => {
    const http = {
        method : 'GET',
        headers : {"Content-type" : 'application/json'},
    }
    return http;
}

export const addMethod = (data) => {
    const http = {
        method : 'POST',
        headers : {"Content-type" : 'application/json'},
        body : JSON.stringify(data)
    }
    return http;
}

export const deleteMethod = () => {
    const http = {
        method : 'DELETE',
        headers : {"Content-type" : 'application/json'},
    }
    return http;
}