import CloseIcon from '@mui/icons-material/Close';
import { useState, useMemo } from "react";

const ArabicTagInput = ({selectedArTags, data})=>{
    const [tags, setTags] = useState([]);
    const addTags = event => {
        if (event.key === "Enter" && event.target.value !== "") {
            setTags([...tags, event.target.value]);
            selectedArTags([...tags, event.target.value]);
            event.target.value = "";
        }
    }

    const removeTags = index => {
        setTags([...tags.filter(tag => tags.indexOf(tag) !== index)]);
        selectedArTags([...tags.filter(tag => tags.indexOf(tag) !== index)]);
    }
    
    useMemo(()=>{
        data ? setTags(data):setTags([])
        return tags
    },[data])

    return (
        <div className="tags-input">
            <ul id="tags">
                {tags?.length > 0 && tags.map((tag, index) => (
                    <li className="tag" key={index}>
                        <span className="tag-close">{tag}</span>
                        <i className="material-icons tag-close-icon" onClick={() => removeTags(index)}><CloseIcon/></i>
                    </li>
                ))}
            </ul>
            <input
                onKeyUp={event => addTags(event)}
                onKeyDown={(e) => { (e.key === 'Enter') && e.preventDefault(); }}
                type="text"
                placeholder="Press enter to add arabic tags"
            />
        </div>
    )
}

export default ArabicTagInput;