import defaultbanner from "../../../assets/images/pages/london.jpg"
import { Col, Row, Card } from 'react-bootstrap';
import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";
import { Link } from 'react-router-dom';
import { Container } from "@mui/material";
import { slickSettings } from "../../../utils/helper";

const TopicItems = ({ topics }) => {
	return (
		<Container id="topic-item" className="mb-5 position-relative">
			<h3 className='lead-title px-2' style={{ color: '#000' }}>Topics</h3>
			{topics.length > 4 ?
				<Carousel {...slickSettings}>
					{topics.map((item, index) => (
						<div className={`p-2 h-100`} key={index} >
							<Card as={Link} to={`/${item.slug}`} className="mx-auto customize-card hover-effect h-100 border-0 rounded-0 shadow-sm">
								<Card.Img variant="top" src={item?.image ? item?.image : defaultbanner} className="rounded-0" />
								<Card.Body className="shadow-lg">
									<p className="link-title" to={`/${item.slug}`}>{item?.name}</p>
								</Card.Body>
							</Card>
						</div>
					))}
				</Carousel> :
				<Row className="m-0">
					{
						topics.map((item, index) => (
							<Col key={index} lg={3} md={6} className="mb-4">
								<Card as={Link} to={`/${item.slug}`} className="mx-auto customize-card hover-effect h-100 border-0 rounded-0 shadow-sm">
									<Card.Img variant="top" src={item?.image ? item?.image : defaultbanner} className="rounded-0" />
									<Card.Body className="shadow-lg">
										<p className="link-title" to={`/${item.slug}`}>{item?.name}</p>
									</Card.Body>
								</Card>
							</Col>
						))
					}
				</Row>
			}

		</Container>
	)
}

export default TopicItems;