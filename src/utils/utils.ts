export const isAuthenticated = (): boolean =>{
    return localStorage.email && localStorage.token && localStorage.role;
}