import React from 'react'
import { Link, useLocation } from '@/lib/router'
import SignIn from '../../../components/common/SignIn'
import { useQuery } from '../../../hooks/useQuery'

const SignInPage: React.FC = () => {
  const query = useQuery()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || query.get('redirectTo')

  return (
    <section>
      <div className='mx-auto max-w-6xl px-4 sm:px-6'>
        <div className='pt-8 pb-12 md:pb-20'>
          <h1 className='mb-4 text-center text-4xl font-bold'>Sign in</h1>
          {/* Form */}
          <div className='mx-auto max-w-sm'>
            <SignIn redirectTo={redirectTo} />
            <div className='my-3 text-center text-primary-600'>
              Not having an account?{' '}
              <Link
                to={redirectTo ? `/signup?redirectTo=${redirectTo}` : '/signup'}
                className='text-blue-600 transition duration-150 ease-in-out hover:underline'
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignInPage
