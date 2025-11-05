import CategoryContentSlice from "../slices/CategoryContentSlice";
import OutsideProjectSlice from "../slices/OutsideProjectSlice";
import ArticleProjectSlice from "../slices/ArticleProjectSlice";
import InsideProjectSlice from "../slices/InsideProjectSlice";
import SaveArticleSlice from "../slices/SaveArticleSlice";
import DocProjectSlice from "../slices/DocProjectSlice";
import AppHistorySlice from "../slices/AppHistorySlice";
import AppProjectSlice from "../slices/AppProjectSlice";
import HomeVideoSlice from "../slices/HomeVideoSlice";
import WordCountSlice from "../slices/WordCountSlice";
import SaveScrapSlice from "../slices/SaveScrapSlice";
import DropDownSlice from "../slices/DropDownSlice";
import HomePageSlice from "../slices/HomePageSlice";
import AppModelSlice from "../slices/AppModelSlice";
import { combineReducers } from "@reduxjs/toolkit";
import ProjectSlice from "../slices/ProjectSlice";
import MessageSlice from "../slices/MessageSlice";
import IsTrialSlice from "../slices/IsTrialSlice";
import AuthorSlice from "../slices/AuthorSlice";
import ScrapeSlice from "../slices/ScrapeSlice";
import ModalSlice from "../slices/ModalSlice";
import VideoSlice from "../slices/VideoSlice";
import AuthSlice from "../slices/AuthSlice";
import PageSlice from "../slices/PageSlice";

const rootReducer = combineReducers({
  AuthSlice,
  PageSlice,
  VideoSlice,
  ModalSlice,
  AuthorSlice,
  ScrapeSlice,
  ProjectSlice,
  MessageSlice,
  IsTrialSlice,
  AppModelSlice,
  DropDownSlice,
  HomePageSlice,
  WordCountSlice,
  HomeVideoSlice,
  SaveScrapSlice,
  AppProjectSlice,
  DocProjectSlice,
  SaveArticleSlice,
  AppHistorySlice,
  InsideProjectSlice,
  OutsideProjectSlice,
  ArticleProjectSlice,
  CategoryContentSlice,
})

export default rootReducer