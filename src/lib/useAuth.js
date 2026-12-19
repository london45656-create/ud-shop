import { useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth'
import { auth } from '../firebase'

const ownerUid = 'wzKLzQy5GQXuJ21ALZjrDsrXOdZ2'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u?.uid === ownerUid ? u : null)
      setLoading(false)
    })
    return unsub
  }, [])

  return { user, loading }
}

export async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  if (cred.user.uid !== ownerUid) {
    await signOut(auth)
    throw new Error('บัญชีนี้ไม่มีสิทธิ์จัดการร้าน')
  }
  return cred.user
}

export async function logout() {
  await signOut(auth)
}
