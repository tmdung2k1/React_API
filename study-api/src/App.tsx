import { useState } from 'react'
import './App.css'
import axios from 'axios'
import './style.scss'

async function getRandomCatUrl(){
  const apikey = 'live_tN0iwUqQzJbz9aurs2VPOSPXzSkfhNCWx7JYwWrRAm1pM4lCJhTQgVJydObSJ8wD'
  const response = await axios.get('https://api.thecatapi.com/v1/images/search?api_key=' + apikey)
  return response.data[0].url;
}

  function App() {
  const [url, seturl] = useState('')
  const [isloading, setisloading] = useState(false);

  async function getloading() {
    setisloading(true)
    seturl(await getRandomCatUrl())
    setTimeout(() => {
      setisloading(false)
    }, 1000);
  }
  return (
    <>
      <div>
        <button onClick={getloading}>Click vao de lay anh meo!</button>
      </div>
      <div>
        { url && 
            <img src={url} alt="cat" />
        }
      </div>
      { isloading && 
        <div className="loading">loading...</div>
      }
    </>
  )
}

export default App
