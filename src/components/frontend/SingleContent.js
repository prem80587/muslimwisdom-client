import SingleSeries from "../../pages/frontend/SingleSeries";
import SingleVideo from "../../pages/frontend/SingleVideo";
import { useNavigate, useParams } from "react-router-dom";
import { Fragment, useEffect, useState } from "react";
import { BASEURL } from "../../utils/helper";
import { useSelector } from "react-redux";
import axios from "axios";


function SingleContent() {
  const navigate = useNavigate()
  const { categoryslug } = useParams()
  const [newSlug, setNewSlug] = useState('');
  const pageData = useSelector(state => state.PageSlice);

  useEffect(() => {
    const type = pageData.find(item => item.slug === categoryslug)?.type;
    setNewSlug(type ?? type)
  }, [navigate])

  return (
    <Fragment>
      {newSlug === "videos" ? <SingleVideo /> : <SingleSeries />}
      {/* {newSlug === "series" && <SingleSeries />} */}
    </Fragment>
  )
}

export default SingleContent;