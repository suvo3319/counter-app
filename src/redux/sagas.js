import { all, put, takeEvery } from "redux-saga/effects";
import * as types from "../constants";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export function helloSagas() {
  console.log("Hello, sagas!");
}

export function* asyncIncrement() {
  yield delay(1000);
  yield put({ type: types.INCREMENT });
}

export function* watchAsyncCalls() {
  yield takeEvery(types.INCREMENT_ASYNC, asyncIncrement);
}

export function* rootSaga() {
  yield all([helloSagas(), watchAsyncCalls()]);
}
