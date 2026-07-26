const API_URL = 'https://serverless-api-teal.vercel.app/api/auth/signin'

export const signIn = async (email, password) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      password,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Login Failed')
  }

  return data
}