import {auth} from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, sendPasswordResetEmail, updatePassword, sendEmailVerification} from "firebase/auth";
export const doCreateUserWithEmailAnPassword = async(email,password) =>
{
    return createUserWithEmailAndPassword(auth, email, password);
}
export const doSignInWithEmailAndPassword = (email, password) => 
{
    return signInWithEmailAndPassword(auth, email, password);
}
export const doSignInWithGoogle = async() => 
{
    //for signing in with google can implement later
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    return result;

}
/*
//for sign out
export const doSignOut = () => 
{
    return auth.signOut()
}
//password reset 
export const doPasswordreset = (email) => 
{
    return sendPasswordResetEmail(auth, email)
}
export const doPasswordChange = (password) =>
{
    return updatePassword(auth.currentUser, password);

}
export const doSendEmailVerification = () => 
{
    return sendEmailVerification(auth.currentUser, {
        url: ${window.location.origin}/home'
    })
}
*/