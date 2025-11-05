import axios from "axios";
import { BASEURL, checktoken, headers } from "./helper";

export function playlistList() {
  let data;
  axios.get(`${BASEURL}/user/playlists`, {
    headers: headers()
  }).then((res) => {
    if (res.data.success === true) {
      data = res.data.data
    }
  }).catch((err) => {
    checktoken(err);
  })
  return data
}

export function updatedPlaylist(id, type) {
  axios.get(`${BASEURL}/admin/item/file/${type}/${id}`, {
    headers: headers()
  }).then((res) => {
    const data = findCheckedPlaylist(res?.data?.data);
    return data
  }).catch((err) => {
    checktoken(err);
  })
}

export const findCheckedPlaylist = (data) => {
  const arr = []
  data.favorites !== undefined && arr.push('favorites')
  data.watchlaters !== undefined && arr.push('watchlaters')
  data?.playlistitems.map((item, index) =>
    arr.push(item.playlist)
  )
  return arr
}

console.log(playlistList());