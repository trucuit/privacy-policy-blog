export function Intro() {
  return (
    <section className="flex-col md:flex-row flex items-center md:justify-between mt-16 mb-16 md:mb-12">
      <div
        style={{
          background: "#fff",
          maxWidth: "800px",
          padding: "2rem",
        }}
      >
        <h1 className="text-5xl md:text-4xl font-bold tracking-tighter leading-tight md:pr-8">
          Chính sách Quyền riêng tư
        </h1>
        <div className="mt-10"></div>

        <h2
          style={{
            fontWeight: "bold",
          }}
        >
          1. Giới thiệu
        </h2>
        <p>
          Ứng dụng <strong>Pat Qr</strong> cam kết bảo vệ quyền riêng tư của
          bạn. Chính sách quyền riêng tư này giải thích cách chúng tôi thu thập,
          sử dụng và bảo vệ thông tin cá nhân của bạn khi bạn sử dụng ứng dụng
          của chúng tôi.
        </p>
        <div className="mt-10"></div>
        <h2
          style={{
            fontWeight: "bold",
          }}
        >
          2. Thông tin Chúng tôi Thu thập
        </h2>
        <p>Chúng tôi có thể thu thập và xử lý các loại thông tin sau đây:</p>
        <ul>
          <li>
            <strong>Thông tin cá nhân:</strong> Chúng tôi không yêu cầu bạn cung
            cấp bất kỳ thông tin cá nhân nào khi sử dụng ứng dụng.
          </li>
          <li>
            <strong>Dữ liệu Quét QR:</strong> Ứng dụng của chúng tôi quét và xử
            lý mã QR, nhưng không lưu trữ bất kỳ dữ liệu nào từ các mã QR này
            trên máy chủ của chúng tôi. Mọi dữ liệu quét được chỉ lưu trữ cục bộ
            trên thiết bị của bạn.
          </li>
        </ul>
        <div className="mt-10"></div>

        <h2
          style={{
            fontWeight: "bold",
          }}
        >
          3. Sử dụng Thông tin
        </h2>
        <p>Thông tin thu thập được sử dụng cho các mục đích sau:</p>
        <ul>
          <li>Để cung cấp và duy trì dịch vụ của chúng tôi.</li>
          <li>Để cải thiện và cá nhân hóa trải nghiệm người dùng.</li>
        </ul>
        <div className="mt-10"></div>

        <h2
          style={{
            fontWeight: "bold",
          }}
        >
          4. Chia sẻ Thông tin
        </h2>
        <p>
          Chúng tôi không chia sẻ thông tin của bạn với bất kỳ bên thứ ba nào,
          ngoại trừ:
        </p>
        <ul>
          <li>Khi có sự đồng ý của bạn.</li>
          <li>Khi cần thiết để tuân thủ các nghĩa vụ pháp lý.</li>
        </ul>
        <div className="mt-10"></div>

        <h2
          style={{
            fontWeight: "bold",
          }}
        >
          5. Bảo mật Thông tin
        </h2>
        <p>
          Chúng tôi thực hiện các biện pháp bảo mật hợp lý để bảo vệ thông tin
          của bạn khỏi truy cập trái phép, mất mát hoặc tiết lộ. Tuy nhiên,
          không có phương thức truyền qua internet hoặc phương thức lưu trữ điện
          tử nào là an toàn tuyệt đối.
        </p>
        <div className="mt-10"></div>

        <h2
          style={{
            fontWeight: "bold",
          }}
        >
          6. Quyền của Người dùng
        </h2>
        <p>
          Bạn có quyền truy cập, sửa đổi hoặc yêu cầu xóa thông tin cá nhân của
          mình. Nếu bạn có bất kỳ câu hỏi hoặc yêu cầu nào liên quan đến quyền
          riêng tư, vui lòng liên hệ với chúng tôi.
        </p>
        <div className="mt-10"></div>

        <h2
          style={{
            fontWeight: "bold",
          }}
        >
          7. Thay đổi Chính sách Quyền riêng tư
        </h2>
        <p>
          Chúng tôi có thể cập nhật chính sách quyền riêng tư này theo thời
          gian. Mọi thay đổi sẽ được đăng trên trang này và có hiệu lực ngay khi
          đăng. Bạn nên kiểm tra trang này thường xuyên để đảm bảo bạn biết về
          các thay đổi.
        </p>
        <div className="mt-10"></div>

        <h2
          style={{
            fontWeight: "bold",
          }}
        >
          8. Liên hệ
        </h2>
        <p>
          Nếu bạn có bất kỳ câu hỏi hoặc mối quan tâm nào về chính sách quyền
          riêng tư này, vui lòng liên hệ với chúng tôi qua:
        </p>
        <ul>
          <li><a href="https://github.com/trucuit/privacy-policy-blog/issues">GitHub Issues</a></li>
        </ul>
      </div>
    </section>
  );
}
