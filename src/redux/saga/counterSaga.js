// src/features/user/userSaga.js
import { call, put, takeLatest } from "redux-saga/effects";
import {
  fetchUserRequest,
  fetchUserSuccess,
  fetchUserFailure,
} from "./userSlice";

function fetchUserApi() {
  return fetch("https://jsonplaceholder.typicode.com/users/1")
    .then((res) => {
      if (!res.ok) throw new Error("Network error");
      return res.json();
    });
}

function* fetchUserWorker() {
  try {
    const user = yield call(fetchUserApi);
    yield put(fetchUserSuccess(user));
  } catch (error) {
    yield put(fetchUserFailure(error.message));
  }
}

export function* userSaga() {
  yield takeLatest(fetchUserRequest.type, fetchUserWorker);
}
