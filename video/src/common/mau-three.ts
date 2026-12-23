/* Tắt quản lý màu của three cho cả bundle, chạy trước mọi module video.
   V005 (canh-3d/chat-lieu.tsx) tắt nó ngay lúc nạp module, mà cờ này là biến toàn cục của three: Root nạp V005 trước các video
   3D sau, nên mọi video 3D đã duyệt và đã đăng đều dựng trong trạng thái tắt. Màu tạo ở cấp module (new THREE.Color, Fog, ...)
   chốt giá trị ngay lúc tạo theo trạng thái đó; video bật lại cờ trong component (V018, V034) chỉ đổi màu tạo lúc render.
   Entry nào không nạp file này trước (bundle thử chỉ có một video) sẽ ra màu khác bản đã duyệt: V034 thành nền đỏ rượu tối
   thay vì hồng tím. Entry mới cho video trong Root: import file này đầu tiên. */
import * as THREE from 'three';

THREE.ColorManagement.enabled = false;
