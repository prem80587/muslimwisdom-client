import { Skeleton, Checkbox, IconButton, Alert, Chip } from '@mui/material'
import { BASEURL, checktoken, headers } from "../../../utils/helper"
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import { Card, Row, Col, Form, Dropdown } from "react-bootstrap"
import { AddProject } from '../../../redux/slices/ProjectSlice'
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye'
import { useRef, useState, useEffect, useMemo } from "react"
import Toaster from '../../../components/common/Toaster'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import Select from "react-dropdown-select"
import { toast } from "react-toastify"
import moment from 'moment'
import axios from 'axios'
import { AppProjectRequest, DeleteProjectRequest, SearchProjectRequest } from '../../../redux/slices/AppProjectSlice'
import { AddOutsideProject } from '../../../redux/slices/OutsideProjectSlice'
import { AddInsideProject } from '../../../redux/slices/InsideProjectSlice'
import { AddDocProject } from '../../../redux/slices/DocProjectSlice'
import { AddArticleProject } from '../../../redux/slices/ArticleProjectSlice'

const Projects = () => {
	const inputRef = useRef([])
	const navigate = useNavigate()
	const dispatch = useDispatch()
	const productNameRef = useRef([])
	const [Index, setIndex] = useState(0)
	const [title, setTitle] = useState('')
	const [edit, setEdit] = useState(false)
	const [type, setType] = useState('all')
	const [nfilter, setNFilter] = useState(-1)
	const [projects, setProjects] = useState([])
	const [projectId, setProjectId] = useState([])
	const filter = { value: -1, label: 'newest' }
	const [redirectUrl, setRedirectUrl] = useState('all')
	const opotionVal = { value: 'all', text: 'All Project' };
	const user = useSelector(state => state.AuthSlice)
	const totalwords = useSelector(state => state.WordCountSlice)
	const { data: projectitems, loading } = useSelector(state => state.AppProjectSlice)
	const options = [
		{ value: 'all', text: 'All Project' },
		{ value: 'inside', text: 'Inside Muslim' },
		{ value: 'outside', text: 'WisdomGPT' },
		{ value: 'article', text: 'Articles' },
		{ value: 'doc', text: 'Doc Reader' },
	]

	const filterText = [
		{ label: 'newest', value: -1 },
		{ label: 'oldest', value: 1 },
	];

	const formatDate = (dateString) => {
		return moment(dateString).format('MMMM Do YYYY, h:mm:ss a');
	}

	const RenameAction = (name, index) => {
		setEdit(true);
		setIndex(index);
		setTitle(name);
	}

	const EnterKeyPress = (e, id) => {
		UpdateProject(title, id);
	}

	const handleProjectId = (e) => {
		let updateids = [...projectId];
		if (e.target.checked) {
			updateids = [...projectId, e.target.value];
		} else {
			updateids.splice(projectId.indexOf(e.target.value), 1);
		}
		setProjectId(updateids);
	}

	const UpdateProject = (title, id) => {
		axios.put(`${BASEURL}/user/project/update/${id}`, { title: title.toLowerCase() }, {
			headers: headers()
		}).then((res) => {
			if (res.data.success === true) {
				toast.success(res.data.message);
				setEdit(false);
				dispatch(AppProjectRequest({ type: type, filter: nfilter }))
			}
		}).catch((err) => { checktoken(err); })
	}

	const DeleteProject = (id) => {
		dispatch(DeleteProjectRequest({ id: projectId.length === 0 ? [id] : projectId, type: type }))
	}

	const SearchProject = (e) => {
		if (e.target.value !== "") {
			dispatch(SearchProjectRequest({ type: type, text: e.target.value, filter: nfilter }))
		} else {
			dispatch(AppProjectRequest({ type: type, filter: nfilter }))
		}
	}

	useMemo(() => {
		if (projectitems && Object.keys(projectitems)?.length > 0) {
			setProjects(projectitems)
		}
		return projects;
	}, [projectitems])

	useEffect(() => {
		const userplan = user?.currentplan?.plankey;
		const userstatus = user?.currentplan?.status;
		if (!user?.currentplan) {
			navigate('/user/chat/outside')
		} else if (userplan === 'inquirers_pass_month' || userplan === 'inquirers_pass_semi' || userplan === 'inquirers_pass_annual') {
			navigate('/user/chat/outside')
		} else if (totalwords > 6000 && userstatus === 'trialing' && (userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) {
			navigate('/user/chat/outside')
		} else if (totalwords > 6000 && userstatus === 'trialing' && (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
			navigate('/user/chat/outside')
		} else {
			dispatch(AppProjectRequest({ type: type, filter: nfilter }))
		}
	}, [])

	return (
		<div id="user-projects" className="p-3" style={{ height: '100vh' }}>
			<Toaster />
			<Col sm={12}>
				<div className="mb-3 d-flex input-field align-items-start justify-content-between">
					<Form.Control type="text" className="custom-field" placeholder="Search projects" style={{ maxWidth: '300px' }} onKeyUp={(e) => { SearchProject(e) }} />
					<div className='d-flex'>
						<Select
							style={{ width: '180px' }}
							options={options}
							values={[opotionVal]}
							searchable={false}
							placeholder="Select"
							labelField="text"
							valueField="value"
							onChange={(value) => {
								setType(value.map(({ value }) => value)[0])
								dispatch(AppProjectRequest({ type: value.map(({ value }) => value)[0], filter: nfilter }))
								setRedirectUrl(value.map(({ value }) => value)[0]);
								// FilterProject(value.map(({ value }) => value)[0]) 
							}} className="multiselect-dropdown"
						/>
						&nbsp;
						<Select
							style={{ width: '150px' }}
							values={[filter]}
							options={filterText}
							labelField="label"
							valueField="value"
							searchable={false}
							className="text-capitalize multiselect-dropdown"
							onChange={(values) => { setNFilter(values.map(({ value }) => value)[0]); dispatch(AppProjectRequest({ type: type, filter: values.map(({ value }) => value)[0] })) }}
						/>
					</div>
				</div>
			</Col>
			{loading &&
				<Row>
					<Col md={4} className="m-auto mb-3">
						<Skeleton variant="rounded" height={150} />
					</Col>
					<Col md={4} className="m-auto mb-3">
						<Skeleton variant="rounded" height={150} />
					</Col>
					<Col md={4} className="m-auto mb-3">
						<Skeleton variant="rounded" height={150} />
					</Col>
				</Row>
			}
			{(projects?.length > 0 && !loading) &&
				<Row>{projects.map((item, index) => {
					return (
						<Col key={item?._id} lg={4} md={6} className="mb-3">
							<Card>
								<Card.Body className="project-card position-relative">
									<div className='d-flex flex-row mb-3 align-items-center'>
										<h5 className="m-0 flex-grow-1">
											{(edit === false) ?
												<Link onClick={(e) => {
													e.preventDefault();
													if (type === 'outside') {
														dispatch(AddOutsideProject(item));
														navigate(`/user/chat/${redirectUrl}`)
													}
													if (type === 'inside') {
														dispatch(AddInsideProject(item));
														navigate(`/user/chat/${redirectUrl}`)
													}
													if (type === 'doc') {
														dispatch(AddDocProject(item));
														navigate(`/user/chat/history/${item._id}/${item.type}`)
													}
													if (type === 'article') {
														dispatch(AddArticleProject(item));
														navigate(`/user/chat/history/${item._id}/${item.type}`)
													}
													if (type === 'all') {
														if (item.type === 'inside') {
															dispatch(AddInsideProject(item));
															navigate(`/user/chat/${'inside'}`)
														}else if (item.type === 'outside') {
															dispatch(AddInsideProject(item));
															navigate(`/user/chat/${'outside'}`)
														}else{
															navigate(`/user/chat/history/${item._id}/${item.type}`)
														}
													}
												}}
													className="text-decoration-none project-name real-name" ref={(el) => productNameRef.current[index] = el}>{item.title}
													<Chip label={item?.type} color="success" className="ms-2" />
												</Link> :
												(Index === index) ?
													<Form.Control type="text" name="title" value={title} onChange={(e) => { setTitle(e.target.value) }} onBlur={(e) => { EnterKeyPress(e, item._id, index) }} ref={(el) => inputRef.current[index] = el} /> :
													<Link className="text-decoration-none project-name" ref={(el) => productNameRef.current[index] = el}>{item.title}
													</Link>
											}</h5>
										<Checkbox
											value={item._id}
											onChange={handleProjectId}
											className=''
											color="success"
											inputProps={{ 'aria-label': 'controlled' }}
										/>
									</div>
									<div className='d-flex flex-row align-items-center project-options'>
										<CalendarMonthIcon style={{ fontSize: '15px' }} />
										<span className="mx-1" style={{ fontSize: '12px' }}>{formatDate(item.createdAt)}</span>
										<Dropdown className="ms-auto">
											<Dropdown.Toggle as="div" className="border-0 project-dropdown btn-light p-0" id={`dropdown-basic-${index}`}>
												<IconButton
													size="small"
													aria-label="account of current user"
													aria-controls="menu-appbar"
													color="inherit"
												>
													<MoreVertIcon />
												</IconButton>
											</Dropdown.Toggle>
											<Dropdown.Menu className="project-abbr border-0 shadow end-0 p-0">
												<Dropdown.Item onClick={() => DeleteProject(item?._id)}><DeleteIcon className="me-1" />Delete</Dropdown.Item>
												<Dropdown.Item onClick={() => { RenameAction(item.title, index) }}><EditIcon className="me-1" />Rename</Dropdown.Item>
												<Dropdown.Item onClick={(e) => {
													e.preventDefault();
													dispatch(AddProject(item))
													navigate('/user/chat/inside')
												}}><RemoveRedEyeIcon className="me-1" />Inside MuslimWisdom Content</Dropdown.Item>
												<Dropdown.Item onClick={(e) => {
													e.preventDefault();
													dispatch(AddProject(item))
													navigate('/user/chat/outside')
												}}><RemoveRedEyeIcon className="me-1" />Outside MuslimWisdom Content</Dropdown.Item>
											</Dropdown.Menu>
										</Dropdown>
									</div>
								</Card.Body>
							</Card>
						</Col>
					)
				})}
				</Row>
			}
		</div>
	)
}

export default Projects;