# 十次落點 · Ten Landings

[香港科學館「投枝有道」](https://hk.science.museum/tc/web/scm/event/fsc2027.html)引發了比較重複試驗的構思。本活動只供安全桌上示範，與賽事器材及評分無關。A、B、C 是模擬課堂資料。四角示例在本機以向量繪製。上載相片僅於當次活動使用，匯出工作檔及圖卡均略去原圖。

平均點偏移是樣本平均座標與靶心的歐氏距離。散布半徑為各點到樣本中心的均方根距離，除數為採用次數，並非母體標準差的無偏估計。偏移不等於平均離靶距離。樣本少時先報試次和條件，資料剔除須加註，並比較剔除前後的結果。x 向右，y 向下，每邊十格。所有組別需使用相同尺度。立體視圖和俯視圖共用同一組座標。重播時的飛行軌跡僅作示意，只有落點列入分析。

Both perspectives use the same measured points. The flight path during replay is illustrative. The interpretation follows [NIST on bias and accuracy](https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc113.htm). The planar four-point mapping is implemented here using a projective transformation. See the [OpenCV geometry overview](https://docs.opencv.org/4.9.0/dd/d52/tutorial_js_geometric_transformations.html). No OpenCV code or image assets are used.
放大鏡只放大靶面的一小部分。落點的實際精確程度取決於相片、校正和點選位置。相同位置可以記錄多次。以編號分辨重疊的落點。記錄頁保留已標記的原始位置，方便再次核對。

The lens enlarges a two-cell square on the board. The photo, calibration and input limit accuracy even when the display shows two decimals. Overlapping observations retain distinct trial numbers. Excluded trials stay on the recording grid for review.
