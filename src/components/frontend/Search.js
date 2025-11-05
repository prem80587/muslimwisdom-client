import axios from "axios";
import { BASEURL } from "../../utils/helper";
import { useState } from "react";
import { Button, Form } from "react-bootstrap";
import SearchIcon from '@mui/icons-material/Search';

function Search() {
  const [data, setData] = useState([])
  const [value, setValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  function onSearch(e) {
    const keyword = e.target.value
    setValue(keyword)
    setIsLoading(false)
    if (keyword === "") {
      return false
    }
    axios.get(`${BASEURL}/search?text=${keyword}`)
      .then((res) => {
        setData(res.data.data);
        setIsLoading(true)
      })
      .catch((err) => console.log(err));
  }


  return (
    <div id="Search" style={{ maxWidth: '400px' }}>
      <div className="search-field col position-relative">
        {/* <Form onSubmit={handleSubmit}>
        </Form> */}
        <Form.Control type="text" value={value} placeholder="Search.." onChange={onSearch} />
        <Button className="position-absolute">
          <SearchIcon className="search-btn" />
        </Button>
      </div>
      <div className={`search-items border-dark-subtle absolute bg-body w-full z-30 p-2 overflow-auto ${!isLoading && "d-none"}`} style={{ maxHeight: "500px" }}>
        <ul className="list-unstyled m-0">
          {data && data?.map((item, index) => (
            <li key={index} className="pb-1" onClick={() => setIsLoading(false)}>
              {item?.type !== undefined ?
                <a href={`/search?text=${item.title ? item.title : item.name}`} className="a-link d-block">
                  {item.title ? item.title : item.name}
                </a> :
                <a href={`/author/${item?.slug}`} className="a-link d-block">
                  {item.title ? item.title : item.name}
                </a>
              }
            </li>
          ))
          }
        </ul>
      </div>
    </div >
  )
}

export default Search;