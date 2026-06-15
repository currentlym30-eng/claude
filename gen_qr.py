"""生成微信二维码"""
import qrcode
from qrcode.image.styledpil import StyledPilImage
from qrcode.image.styles.moduledrawers import RoundedModuleDrawer

url = 'https://weixin.qq.com'

qr = qrcode.QRCode(
    version=5,
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=14,
    border=4,
)
qr.add_data(url)
qr.make(fit=True)

# 基础版本 - 微信绿色
img = qr.make_image(fill_color='#07C160', back_color='white')
img.save('wechat_qrcode.png')

# 圆角风格版本
img2 = qr.make_image(
    image_factory=StyledPilImage,
    module_drawer=RoundedModuleDrawer(),
    fill_color='#07C160',
    back_color='white',
)
img2.save('wechat_qrcode_rounded.png')

print(f'✅ 已生成: wechat_qrcode.png')
print(f'✅ 已生成: wechat_qrcode_rounded.png')
