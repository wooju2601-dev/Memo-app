import { useEffect, useState } from "react";

function App() {
  /*
    제목 상태
  */
  const [title, setTitle] = useState("");

  /*
    내용 상태
  */
  const [content, setContent] = useState("");

  /*
    메모 목록 상태
  */
  const [memos, setMemos] = useState([]);

  /*
    검색 상태
  */
  const [search, setSearch] = useState("");

  /*
    수정 중인 id
  */
  const [editId, setEditId] = useState(null);

  /*
    서버 주소
  */
  const API_URL = "http://localhost:5000";

  /*
    메모 목록 조회
  */
  const fetchMemos = async () => {
    const response = await fetch(
      `${API_URL}/memos`
    );

    const data = await response.json();

    setMemos(data);
  };

  /*
    처음 실행 시 목록 조회
  */
  useEffect(() => {
    fetchMemos();
  }, []);

  /*
    메모 저장
  */
  const saveMemo = async () => {
    if (!title || !content) {
      alert("제목과 내용을 입력하세요.");
      return;
    }

    /*
      수정 모드
    */
    if (editId) {
      await fetch(
        `${API_URL}/memos/${editId}`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            title,
            content,
          }),
        }
      );

      setEditId(null);
    } else {
      /*
        추가 모드
      */
      await fetch(`${API_URL}/memos`, {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          title,
          content,
        }),
      });
    }

    /*
      입력 초기화
    */
    setTitle("");
    setContent("");

    /*
      목록 다시 조회
    */
    fetchMemos();
  };

  /*
    삭제
  */
  const deleteMemo = async (id) => {
    await fetch(`${API_URL}/memos/${id}`, {
      method: "DELETE",
    });

    fetchMemos();
  };

  /*
    수정 버튼 클릭
  */
  const editMemo = (memo) => {
    setTitle(memo.title);
    setContent(memo.content);

    setEditId(memo.id);

    /*
      수정 시 맨 위로 이동
    */
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /*
    검색 필터
  */
  const filteredMemos = memos.filter(
    (memo) =>
      memo.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      memo.content
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-5">

      {/* 전체 컨테이너 */}
      <div className="max-w-6xl mx-auto">

        {/* 메인 제목 */}
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Memo App
        </h1>

        {/* 좌우 레이아웃 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* 왼쪽 영역 */}
          <div className="space-y-5">

            {/* 검색 카드 */}
            <div className="bg-white rounded-2xl shadow-lg p-5">

              <h2 className="text-xl font-bold mb-3 text-gray-700">
                메모 검색
              </h2>

              <input
                type="text"
                placeholder="제목 또는 내용을 검색하세요..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="w-full border border-gray-300 rounded-xl p-4 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* 메모 작성 카드 */}
            <div className="bg-white rounded-2xl shadow-lg p-6">

              {/* 카드 제목 */}
              <div className="mb-6">

                <h2 className="text-2xl font-bold text-gray-800">
                  {editId
                    ? "메모 수정"
                    : "메모 작성"}
                </h2>


              </div>

              {/* 제목 입력 */}
              <div className="mb-4">

                <label className="block mb-2 font-semibold text-gray-700">
                  제목
                </label>

                <input
                  type="text"
                  placeholder="메모 제목 입력"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* 내용 입력 */}
              <div className="mb-5">

                <label className="block mb-2 font-semibold text-gray-700">
                  내용
                </label>

                <textarea
                  placeholder="메모 내용을 입력하세요"
                  value={content}
                  onChange={(e) =>
                    setContent(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-xl p-4 h-52 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* 저장 버튼 */}
              <button
                onClick={saveMemo}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition duration-200"
              >
                {editId
                  ? "수정 완료"
                  : "메모 저장"}
              </button>

            </div>
          </div>

          {/* 오른쪽 영역 */}
          <div className="bg-white rounded-2xl shadow-lg p-6">

            <h2 className="text-2xl font-bold mb-5 text-gray-800">
              메모 목록
            </h2>

            {/* 메모 리스트 */}
            <div className="space-y-4 max-h-[700px] overflow-y-auto pr-2">

              {filteredMemos.length === 0 ? (
                <p className="text-gray-500">
                  메모가 없습니다.
                </p>
              ) : (
                filteredMemos.map((memo) => (
                  <div
                    key={memo.id}
                    className="border border-gray-200 rounded-2xl p-5 bg-gray-50 hover:shadow-md transition"
                  >

                    {/* 메모 제목 */}
                    <h3 className="text-2xl font-bold mb-3 text-gray-800">
                      {memo.title}
                    </h3>

                    {/* 메모 내용 */}
                    <p className="text-gray-700 whitespace-pre-wrap mb-5 leading-relaxed">
                      {memo.content}
                    </p>

                    {/* 버튼 영역 */}
                    <div className="flex gap-3">

                      {/* 수정 버튼 */}
                      <button
                        onClick={() =>
                          editMemo(memo)
                        }
                        className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-xl transition"
                      >
                        수정
                      </button>

                      {/* 삭제 버튼 */}
                      <button
                        onClick={() =>
                          deleteMemo(memo.id)
                        }
                        className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl transition"
                      >
                        삭제
                      </button>

                    </div>
                  </div>
                ))
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;