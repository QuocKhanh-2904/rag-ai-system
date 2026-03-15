const { searchData } = require("./dataservice");
const { cleanText } = require("../utils/datacleaner");

function handleChat(message) {

    const cleaned = cleanText(message);

    const result = searchData(cleaned);

    if (result) {
        return result.content;
    }

    return "Xin lỗi, tôi chưa có thông tin về nội dung này.";
}

module.exports = {
    handleChat
};