import {useState, useEffect, useCallback} from 'react'
import Cookies from 'js-cookie'
import {keysToCamel} from '../Utilities'

const useGetApi = url => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const getData = useCallback(async () => {
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      setLoading(true)
      setError(null)

      const response = await fetch(url, options)

      // ✅ handle unsuccessful responses properly
      if (!response.ok) {
        throw new Error('failed')
      }

      const resData = await response.json()
      const toCamelCase = keysToCamel(resData)
      setData(toCamelCase)
    } catch (err) {
      setError(err)
      setData(null)
    } finally {
      setLoading(false)
    }
  }, [url])

  useEffect(() => {
    getData()
  }, [getData])

  const reFetch = getData
  return [data, loading, error, reFetch]
}

export default useGetApi
