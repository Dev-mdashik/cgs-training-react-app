const token = localStorage.getItem('token');

export const getMethod = () => {
    const http = {
        method : 'GET',
        headers : {"Content-type" : 'application/json'},
    }
    return http;
}

export const putMethod = (data) => {
    const http = {
        method : 'PUT',
        headers : {"Content-type" : 'application/json', 'Authorization' : token},
        body : JSON.stringify(data),
    }
    return http;
}

export const postMethod = (data) => {
    const http = {
        method : 'POST',
        headers : {"Content-type" : 'application/json', 'Authorization' : token},
        body : JSON.stringify(data)
    }
    return http;
}

export const deleteMethod = () => {
    const http = {
        method : 'DELETE',
        headers : {"Content-type" : 'application/json', 'Authorization' : token},
    }
    return http;
}