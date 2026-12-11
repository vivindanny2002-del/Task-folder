import { signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth, provider } from './firebaseConfig'

function GoogleAuth() {

    function handleAuth(){
        signInWithPopup(auth,provider)
        .then(res => {
            console.log(res);
            
        })
    }
  return (
    <div>
      <button onClick={handleAuth}>continue with google</button>
    </div>
  )
}

export default GoogleAuth
