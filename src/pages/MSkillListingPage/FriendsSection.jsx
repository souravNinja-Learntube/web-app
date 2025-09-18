import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { Tab } from '@headlessui/react';
import { classNames } from './../../utils/classNames';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserCircle } from '@fortawesome/free-solid-svg-icons';

export default function FriendsSection({
  friendLearningSkill,
  responseCallback,
  otherfriendLearningSkill,
}) {
  let [openModal, setOpenModal] = useState(false);
  const items = [
    'Friends Enrolled in same skill',
    'Friends Doing other Courses',
  ];
  return (
    <>
      {otherfriendLearningSkill?.length > 0 ? (
        <>
          <div className="mt-5 mb-2 flex items-center rounded-md border-2 p-2 text-xs text-[#9E9E9E] shadow-lg md:text-base">
            <div className="flex basis-[50%] -space-x-2 md:basis-auto">
              {otherfriendLearningSkill
                .slice(0, Math.min(4, otherfriendLearningSkill.length))
                .map((friend) => (
                  <>
                    {friend.profile_image ? (
                      <img
                        className="inline-block h-6 w-6 rounded-full object-cover ring-2 ring-white md:h-8 md:w-8"
                        src={friend.profile_image}
                        width={window.innerWidth > 758 ? '32px': '24px'}
                        height={window.innerWidth > 758 ? '32px': '24px'}
                        alt="profile image"
                      />
                    ) : (
                      <FontAwesomeIcon
                        icon={faUserCircle}
                        size={'lg'}
                        className={'h-6 w-6 rounded-full ring-2 md:h-8 md:w-8'}
                      />
                    )}
                  </>
                ))}
            </div>
            {otherfriendLearningSkill.length > 2 ? (
              <div className="pl-8">
                {otherfriendLearningSkill[0]?.name},{' '}
                {otherfriendLearningSkill[1]?.name} &{' '}
                {otherfriendLearningSkill.length} other friends are learning
                other courses{' '}
                <span
                  className="cursor-pointer text-[#676767] underline"
                  onClick={() => setOpenModal(true)}
                >
                  See more
                </span>
              </div>
            ) : (
              <div className="pl-2">
                check what your friends are learning
                <span
                  className="cursor-pointer underline"
                  onClick={() => setOpenModal(true)}
                >
                  &nbsp;See more
                </span>
              </div>
            )}
          </div>
        </>
      ) : (
        <button
          className="my-4 mx-auto flex items-center rounded border-2 px-4 py-2 text-[12px] font-semibold text-[#252525] shadow-lg md:text-lg"
          onClick={() => responseCallback()}
        >
          <img
            src="https://assets.learntube.ai/files/skill_page/google-logo.svg?ik-sdk-version=javascript-1.4.3&updatedAt=1657262670929"
            alt="google-logo"
            className="mr-2 inline h-6 w-6"
            width={24}
            height={24}
          />
          Sync Google Contacts to see your friends{' '}
        </button>
      )}
      <Dialog
        open={openModal}
        onClose={() => setOpenModal(false)}
        as="div"
        className="fixed inset-0 z-10 flex flex-col items-center justify-center overflow-y-auto md:mt-20 md:justify-start"
      >
        <Dialog.Overlay className="fixed inset-0 z-10 bg-black opacity-70" />
        <Dialog.Title />
        <Dialog.Description />
        <div className="z-10 flex h-5/6 w-5/6 flex-col  rounded bg-white text-center shadow-2xl md:h-4/5 md:w-1/3">
          <Tab.Group defaultIndex={1}>
            <Tab.List className="flex w-full cursor-pointer ">
              {items.map((item) => (
                <Tab
                  key={item}
                  className={({ selected }) =>
                    classNames(
                      'w-full rounded border-[1px] py-2.5 px-1 text-[10px] font-semibold leading-5 shadow-md md:w-full md:px-2 md:text-[14px]',
                      selected
                        ? 'bg-[#1AB892] font-bold text-white'
                        : 'border-2 border-[#E6E6E6] bg-[#FBFBFB] text-[#1AB892] md:hover:bg-[#F3F3F3]'
                    )
                  }
                >
                  {item}
                </Tab>
              ))}
            </Tab.List>
            <Tab.Panels>
              <Tab.Panel className={classNames('w-full rounded-xl bg-white ')}>
                <div className="overflow-x-auto ">
                  <div className="inline-block min-w-full  align-middle ">
                    <div className="overflow-hidden border-b border-gray-200 shadow sm:rounded-lg">
                      <table className="min-w-full divide-y divide-gray-200">
                        <tbody className="divide-y divide-gray-200 bg-white">
                          {friendLearningSkill.map((item, idx) => (
                            <tr key={idx}>
                              <td className="px-2 py-4 md:px-6 ">
                                <div className="flex items-center">
                                  <div className="h-10 flex-shrink-0 md:w-10">
                                    {item.profile_image ? (
                                      <img
                                        className="h-10 w-10 rounded-full"

                                        width={40}
                                        height={40}
                                        src={item.profile_image}
                                        alt="profile image"
                                      />
                                    ) : (
                                      <FontAwesomeIcon
                                        icon={faUserCircle}
                                        size={'lg'}
                                        className={'h-10 w-10 rounded-full'}
                                      />
                                    )}
                                  </div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">
                                      {item.name}
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </Tab.Panel>
              <Tab.Panel className={classNames('w-full rounded-xl bg-white ')}>
                <div className="overflow-x-auto ">
                  <div className="inline-block min-w-full  align-middle ">
                    <div className="overflow-hidden border-b border-gray-200 shadow sm:rounded-lg">
                      <table className="min-w-full divide-y divide-gray-200">
                        <tbody className="divide-y divide-gray-200 bg-white">
                          {otherfriendLearningSkill.map((item, idx) => (
                            <tr key={idx}>
                              <td className="px-2 py-4 md:px-6 ">
                                <div className="flex items-center">
                                  <div className="h-10 flex-shrink-0 md:w-10">
                                    {item.profile_image ? (
                                      <img
                                        className="h-10 w-10 rounded-full"
                                        width={40}
                                        height={40}
                                        src={item.profile_image}
                                        alt="profile image"
                                      />
                                    ) : (
                                      <FontAwesomeIcon
                                        icon={faUserCircle}
                                        size={'lg'}
                                        className={'h-10 w-10 rounded-full'}
                                      />
                                    )}
                                  </div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">
                                      {item.name}
                                    </div>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </Tab.Panel>
            </Tab.Panels>
          </Tab.Group>
        </div>
      </Dialog>
    </>
  );
}
