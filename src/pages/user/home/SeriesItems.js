import { HomePageMedia } from "../../../components/frontend/MediaCard";
import { slickSettings } from "../../../utils/helper";
import "react-multi-carousel/lib/styles.css";
import { Row, Col } from 'react-bootstrap';
import Carousel from "react-multi-carousel";
import { Container } from "@mui/material";

const SeriesItems = ({ series }) => {

	return (
		<Container id="series-item" className="mb-5 position-relative">
			<h3 className='lead-title px-2' style={{ color: '#000' }}>Series</h3>
			{
				(series.length > 4) ?
					<Carousel {...slickSettings}>
						{series.map((item, index) => (
							<div className={`p-2 h-100`} key={index}>
								<HomePageMedia
									customtype={'pureseries'}
									title={item?.title}
									thumbnail={item?.thumbnail}
									slug={`/seriesitem/${item?.slug}`}
									season={item?.season?.name}
									videoActions={false}
									author={item?.authorinfo}
								/>
							</div>
						))
						}
					</Carousel> :
					<Row className="m-0 align-items-stretch">
						{series.map((item, index) => (
							<Col lg={3} md={6} className={`p-2`} key={index} >
								<HomePageMedia
									customtype={'pureseries'}
									title={item?.title}
									thumbnail={item?.thumbnail}
									slug={`/seriesitem/${item?.slug}`}
									season={item?.season?.name}
									videoActions={false}
									author={item?.authorinfo}
								/>
							</Col>
						))
						}
					</Row>
			}
		</Container>
	)
}
export default SeriesItems;