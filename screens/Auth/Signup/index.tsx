import React from 'react'
import { Link } from '@/lib/router'
import SignUp from '../../../components/common/SignUp'

const SignUpPage: React.FC = () => {
  return (
    <section>
      <div className='mx-auto max-w-6xl px-4 sm:px-6'>
        <div className='pb-12 md:pb-20 mt-4'>
          <h1 className='mb-4 text-center text-4xl font-bold'>Sign up</h1>
          {/* Form */}
          <div className='mx-auto max-w-sm'>
            <SignUp />
            <div className='mt-6 text-center text-primary-600'>
              Already using Smart Boards?{' '}
              <Link
                to='/signin'
                className='text-blue-600 transition duration-150 ease-in-out hover:underline'
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default SignUpPage
