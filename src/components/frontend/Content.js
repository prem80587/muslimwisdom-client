import { useLocation, useNavigate } from 'react-router-dom'
import { Fragment, useState, useEffect } from 'react'
import Series from '../../pages/frontend/Series'
import Topics from '../../pages/frontend/Topics'
import { useSelector } from 'react-redux'

function Content() {
  const pageData = useSelector(state => state.PageSlice);
  const [newSlug, setNewSlug] = useState('');
  const [category, setCategory] = useState('');
  const navigate = useNavigate()
  const location = useLocation()
  const slug = location.pathname.slice(1)

  useEffect(() => {
    const type = pageData.find(item => item.slug === slug)?.type;
    const category = pageData.find(item => item.slug === slug)?.category;
    setNewSlug(type ?? type)
    setCategory(category)

    //eslint-disable-next-line
  }, [navigate, newSlug])

  return (
    <Fragment>
      {(newSlug === "series" || newSlug === "videos") && <Series />}
      {(newSlug === "topics") &&
        (category === null ? <Topics /> : <Series />)
      }
    </Fragment>
  )
}

export default Content;