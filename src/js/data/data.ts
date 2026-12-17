import { Data } from "./data.types";
import defenders from "./defenders";
import nonMcu from "./nonMcu";
import miscTv from "./miscTv";
import phase01 from "./phase01";
import phase02 from "./phase02";
import phase03 from "./phase03";
import phase04 from "./phase04";
import phase05 from "./phase05";
import phase06 from "./phase06";

const data: Data = {
    shows: [...phase01, ...phase02, ...defenders, ...phase03, ...phase04, ...miscTv, ...phase05, ...phase06, ...nonMcu],
};

export default data;
