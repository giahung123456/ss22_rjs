
import { UserOutlined } from '@ant-design/icons';
import { Input } from 'antd';
export default function Ex2() {
    return (
        <>
            <div className='flex'>
                <div>
                    <Input size="large" placeholder="large size" prefix={<UserOutlined />} />
                    <br />
                    <br />
                    <Input placeholder="default size" prefix={<UserOutlined />} />
                    <br />
                    <br />
                    <Input size="small" placeholder="small size" prefix={<UserOutlined />} />
                </div>
               
            </div>


        </>
    )
}
