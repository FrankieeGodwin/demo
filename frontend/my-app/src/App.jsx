import { useState , useEffect } from 'react'

function App(){
  const [originalUrl,setOriginalUrl] = useState("");
  const [shortCode,setShortCode] = useState("");
  const [urls,setUrls] = useState([]);
  
  const fetchUrls = async ()=>{
    try{
      const res = await fetch("http://localhost:5000/api/getAll");
      const data = await res.json();
      data.map((url,index) =>{
        console.log(url.shortCode);
      })
      setUrls(data);
    }catch(e){
      console.log("Error: ",e);
    }
  }

  useEffect(()=>{
    fetchUrls();
    console.log(urls);
  },[]);

  const shortenUrl = async ()=>{
    try{
      if(!originalUrl.trim()){
        alert("Enter URL to Shorten");
        return;
      }
      console.log(originalUrl);
      const res = await fetch(`http://localhost:5000/api/addUrl`,{
        method:"POST",
        body:JSON.stringify({
          originalUrl:originalUrl
        }),
        headers:{
          "Content-Type":"application/json"
        }
      })

      const data= await res.json();

      console.log(data);

      setOriginalUrl("");
      setShortCode(data.shortURL);

      console.log(shortCode);

      fetchUrls();
    }catch(e){
      console.log("Error: ",e);
    }
  }
  return (<>
    <div className="flex flex-col gap-5 p-[10%] items-center justify-center">
      <h1 className="text-red-500 font-bold text-4xl">URL SHORTENER</h1>
      <input
      className="border-2 rounded-xl w-[50%] p-[1%]"
        type = "text"
        placeholder = "Enter URL"
        value = {originalUrl}
        onChange = {(e)=> setOriginalUrl(e.target.value)}
      >
      </input>

      <button 
      className="bg-red-500 text-white text-xl border-2 rounded-xl p-[1%]"
      type = "button"
      onClick={shortenUrl}
      >
        Shorten Url
      </button>

      {shortCode && <a href={shortCode}
      className="text-blue-500"
      >{shortCode}</a>}
      {shortCode === ""  && <h1 className="text-center text-xl font-bold text-red-500">ShortCode Yet to be generated</h1>}
    </div>

    {/* <div className="flex items-center p-[5%] justify-center">
      {shortCode && <a href={shortCode}
      className="text-blue-500"
      >{shortCode}</a>}
      {shortCode === ""  && <h1 className="text-center">ShortCode Yet to be generated</h1>}
    </div> */}

    <div className="flex flex-col items-center justify-center">
      <table className="text-red-500">
        <thead>
          <tr>
            <th>Url</th> <th>Short Url</th>
          </tr>
        </thead>
        <tbody>
          {urls.map((url,index)=>{
            return(<tr>
              <td>{url.originalUrl}</td> <td><a href={`http://localhost:5000/api/redirect/${url.shortCode}`}>{url.shortCode}</a></td>
            </tr>)
          })}
        </tbody>
      </table>
    </div>
    </>
  )
}

export default App;