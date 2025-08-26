export const checkValidateData=(email,password) => {
    const isEmailValid = 
    /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/.test(email)
    const isPasswordValid = 
    /(?=^.{8,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/.test(password)

    if(!isEmailValid) return "Email id Invalid";
    if(!isPasswordValid) return "Password Invalid"

    return null ; 

}