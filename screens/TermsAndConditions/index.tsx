import React from 'react'

const TermsAndConditions: React.FC = () => {
  return (
    <section className='relative bg-white px-4 py-8'>
      <div className='container mx-auto my-8'>
        <h1 className='mb-4 text-center text-4xl font-bold'>
          Terms of Service
        </h1>

        <div className='m-auto max-w-4xl justify-center p-0'>
          {/* Section 1 */}
          <section className='mb-6'>
            <h2 className='mb-4 text-2xl font-semibold'>
              User’s Responsibilities
            </h2>
            <ul className='ml-6 list-disc'>
              <li>
                With the exception of situations in which such activity is the
                consequence of unauthorized access brought about by holes in the
                Service itself, the User is in charge of all activity occurring
                on its Users' accounts. The responsibility for any violations by
                a User rests with the User, who shall make sure User is aware of
                and abide by the duties and limitations in this Agreement.
              </li>
              <li>
                Smart Boards may stop access to the Service and take reasonable
                measures to alert the User and swiftly rectify any issues if the
                User's use of the Service materially compromises Smart Boards'
                security or integrity.
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className='mb-6'>
            <h2 className='mb-4 text-2xl font-semibold'>
              Third-Party Services
            </h2>
            <ul className='ml-6 list-disc'>
              <li>
                The Service might interact with apps, services, or goods
                provided by third parties that Smart Boards does not own or
                control ("Third-Party Services"). Using these Third-Party
                Services in addition to our Service is entirely up to the users.
                Users agree to provide Smart Boards their credentials only in
                order to allow Smart Boards to deliver its service, should the
                integration of the Service with any Third-Party Service be
                necessary.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className='mb-6'>
            <h2 className='mb-4 text-2xl font-semibold'>
              Use of the Smart Boards
            </h2>
            <ul className='ml-6 list-disc'>
              <li>
                Smart Boards offers a cloud-based service that provides smart
                boards for support, sales, and user engagement (the "Service").
                Anything the User (including Users) configures, customizes,
                uploads, or otherwise uses through the Service is considered a
                "User Submission." The User is solely responsible for all User
                Submissions they contribute to the Service. The Service may
                include templates, scripts, documentation, and other materials
                that help the User use the Service ("Smart Boards Content").
                Users will not have access to the underlying code or software of
                the Service (collectively, the "Software") and will not receive
                a copy of the Software itself.
              </li>
              <li>
                The Service, Software, Smart Boards Content, Documentation, and
                any other materials that Smart Boards makes available to the
                User are all owned by Smart Boards (collectively, the "Smart
                Boards Materials"). All rights, title, and interest in and to
                the Smart Boards Materials, all related and underlying
                technology, and any updates, improvements, modifications, or
                fixes thereto, as well as any derivative works of or
                modifications to any of the foregoing, are reserved by Smart
                Boards. This includes all intellectual property rights. Under
                this Agreement, Smart Boards reserves all rights not expressly
                granted to the User, and no implied licenses are granted.
              </li>
              <li>
                The Service has configurable options that let Users authorize
                other Users to carry out specific actions on the Service
                ("Permissions"). All Permissions must be defined and managed by
                the User alone, including deciding which Users are able to set
                what Permissions. As a result, Smart Boards is not liable for
                permissions set by the User or its Users, nor is it responsible
                for managing permissions.
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className='mb-6'>
            <h2 className='mb-4 text-2xl font-semibold'>
              Prohibited Activities
            </h2>
            <ul className='ml-6 list-disc'>
              <li>
                You agree not to engage in any illegal or unauthorized
                activities on our website.
              </li>
              <li>
                Any attempt to interfere with the proper functioning of the site
                is strictly prohibited.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className='mb-6'>
            <h2 className='mb-4 text-2xl font-semibold'>Governing Law</h2>
            <li className='mb-4'>
              These terms and conditions are governed by and construed in
              accordance with the laws of Auckland,New Zealand.
            </li>
          </section>

          {/* Section 6 */}
          <section className='mb-6'>
            <h2 className='mb-4 text-2xl font-semibold'>Contact Us</h2>
            <li>
              If you have any questions or concerns about our Terms of Service,
              please contact us at{' '}
              <a className='text-blue-500' href='mailto:blazecode.io@gmail.com'>
                blazecode.io@gmail.com
              </a>
              .
            </li>
          </section>
        </div>
      </div>
    </section>
  )
}

export default TermsAndConditions
