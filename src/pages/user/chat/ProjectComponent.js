import { AddOutsideProject, OutsideProjectCreateReq, OutsideProjectRequest } from '../../../redux/slices/OutsideProjectSlice'
import { AddInsideProject, InsideProjectCreateReq, InsideProjectRequest } from '../../../redux/slices/InsideProjectSlice'
import { AddArticleProject, ArticleProjectCreateReq, ArticleProjectRequest } from '../../../redux/slices/ArticleProjectSlice'
import ButtonSpinner from '../../../components/frontend/ButtonSpinner'
import { BASEURL, checktoken, headers } from "../../../utils/helper"
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Fragment, useEffect, useMemo, useState } from "react"
import Toaster from '../../../components/common/Toaster'
import { useDispatch, useSelector } from "react-redux"
import UpdateIcon from '@mui/icons-material/Update'
import { Button, Grid, Stack } from '@mui/material'
import { icons } from '../../../assets/js/icons'
import AddIcon from '@mui/icons-material/Add'
import { toast } from "react-toastify"
import { Form } from "react-bootstrap"
import axios from 'axios'
import { AddDocProject, DocProjectCreateReq, DocProjectRequest } from '../../../redux/slices/DocProjectSlice'

const ProjectComponent = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const [spinner, setSpinner] = useState(false)
    const [project, setProject] = useState({ title: '' })
    const { data: isOutProject, loading: oloading } = useSelector(state => state.OutsideProjectSlice)
    const { data: isInProject, loading: iloading } = useSelector(state => state.InsideProjectSlice)
    const { data: isArtiProject, loading: arloading } = useSelector(state => state.ArticleProjectSlice)
    const { data: isDocProject, loading: dloading } = useSelector(state => state.DocProjectSlice)

    const CreateProject = () => {
        if (pathname === '/user/chat/outside') {
            dispatch(OutsideProjectCreateReq({ title: project.title, type: 'outside' }))
        }
        if (pathname === '/user/chat/inside') {
            dispatch(InsideProjectCreateReq({ title: project.title, type: 'inside' }))
        }
        if (pathname === '/user/chat/articles') {
            dispatch(ArticleProjectCreateReq({ title: project.title, type: 'article' }))
        }
        if (pathname === '/user/chat/scrap-reader') {
            dispatch(DocProjectCreateReq({ title: project.title, type: 'doc' }))
        }
    }

    const EnterKeyPress = (e, id) => {
        e.keyCode === 13 && UpdateProject(project.title, id);
    }

    const UpdateProject = (title, id) => {
        if (title === "") {
            toast.error("Project name required!")
            return
        }
        setSpinner(true)
        axios.put(`${BASEURL}/user/project/update/${id}`, { title: title.toLowerCase() }, {
            headers: headers()
        }).then((res) => {
            if (res.data.success === true) {
                setProject(res.data.data)
                toast.success(res.data.msg)
                if (pathname === '/user/chat/outside') {
                    dispatch(AddOutsideProject(res.data.data))
                }
                if (pathname === '/user/chat/inside') {
                    dispatch(AddInsideProject(res.data.data))
                }
                if (pathname === '/user/chat/articles') {
                    dispatch(AddArticleProject(res.data.data))
                }
                if (pathname === '/user/chat/scrap-reader') {
                    dispatch(AddDocProject(res.data.data))
                }
            }
            setSpinner(false)
        }).catch((err) => {
            checktoken(err);
            setSpinner(false)
            if (err?.response?.data !== undefined) {
                toast.error(err?.response?.data.error);
            }
        })
    }

    useMemo(() => {
        if (pathname === '/user/chat/outside') {
            if (isOutProject && Object.keys(isOutProject).length > 0) {
                setProject(isOutProject)
            }
        }
        if (pathname === '/user/chat/inside') {
            if (isInProject && Object.keys(isInProject).length > 0) {
                setProject(isInProject)
            }
        }
        if (pathname === '/user/chat/articles') {
            if (isArtiProject && Object.keys(isArtiProject).length > 0) {
                setProject(isArtiProject)
            }
        }
        if (pathname === '/user/chat/scrap-reader') {
            if (isDocProject && Object.keys(isDocProject).length > 0) {
                setProject(isDocProject)
            }
        }
        return project
    }, [isOutProject, isInProject, isArtiProject, isDocProject])

    useEffect(() => {
        if (pathname === '/user/chat/outside') {
            if (isOutProject && Object.keys(isOutProject).length > 0) {
                setProject(isOutProject)
            } else {
                dispatch(OutsideProjectRequest('outside'))
            }
        }
        if (pathname === '/user/chat/inside') {
            if (isInProject && Object.keys(isInProject).length > 0) {
                setProject(isInProject)
            } else {
                dispatch(InsideProjectRequest('inside'))
            }
        }
        if (pathname === '/user/chat/articles') {
            if (isArtiProject && Object.keys(isArtiProject).length > 0) {
                setProject(isArtiProject)
            } else {
                dispatch(ArticleProjectRequest('article'))
            }
        }
        if (pathname === '/user/chat/scrap-reader') {
            if (isDocProject && Object.keys(isDocProject).length > 0) {
                setProject(isDocProject)
            } else {
                dispatch(DocProjectRequest('doc'))
            }
        }
        // eslint-disable-next-line
    }, [navigate])

    return (
        <Fragment>
            <Toaster />
            <Grid container id="chat-header" className="user-dashboard-header py-2 px-3 border-border border-y-[1px] align-items-center sticky top-0 bg-white start-0 end-0 grow flex-wrap-reverse justify-between">
                <Grid item xs={12} sm={4}>
                    <Form.Control className="border-0 ps-0" type="text" value={project.title} onKeyUp={(e) => { EnterKeyPress(e, project._id) }} onChange={(e) => { setProject({ ...project, title: e.target.value }) }} onFocus={(e) => {
                        e.target.value = ""
                        setProject({ ...project, title: "" })
                    }} placehoder="Project name" style={{ maxWidth: '500px' }} />
                </Grid>
                <Grid item xs={12} sm={8}>
                    <Stack direction="row" className="gap-[8px] justify-content-end">
                        <Button startIcon={<UpdateIcon />} className="primary-blue-btn ff-lato" onClick={() => { UpdateProject(project.title, project._id) }}>Save Project {spinner && <ButtonSpinner />}</Button>
                        <Button startIcon={<AddIcon />} className="primary-blue-btn ff-lato" onClick={CreateProject}>create project {oloading && <ButtonSpinner />}</Button>
                        <Button startIcon={icons.MuiHistory} LinkComponent={Link} to="/user/chat/projects" className="primary-blue-btn ff-lato">History</Button>
                    </Stack>
                </Grid>
            </Grid>
        </Fragment>
    )
}

export default ProjectComponent;