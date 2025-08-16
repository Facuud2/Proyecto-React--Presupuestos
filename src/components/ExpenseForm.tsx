import { Fragment } from 'react'
import { PlusCircleIcon } from '@heroicons/react/24/outline'
import { Dialog, Transition } from '@headlessui/react'
import { useBudget } from '../hooks/useBudget';
import ExpenseModal from './ExpenseModal';


export default function ExpenseForm() {

    const { state, dispatch } = useBudget();

    return (
        <>
            <div className="fixed right-6 bottom-6 flex items-center justify-center z-50">
                <button
                    type="button"
                    className="group bg-gradient-to-br from-purple-600 via-purple-800 to-slate-900 p-1 rounded-full shadow-2xl border-4 border-slate-700 hover:from-purple-700 hover:to-slate-800 focus:outline-none focus:ring-4 focus:ring-purple-400/40 transition-all duration-300"
                    title="Agregar gasto"
                    onClick={() => dispatch({ type: 'show-modal' })}
                >
                    <PlusCircleIcon className="w-16 h-16 text-white group-hover:text-purple-300 group-active:scale-95 transition-all duration-200 drop-shadow-lg"

                    />
                </button>
            </div>

            <Transition appear show={state.modal} as={Fragment}>
                <Dialog as="div" className="relative z-10" onClose={() => dispatch({ type: 'hide-modal' })} style={{}}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black opacity-50" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-slate-900 border-2 border-purple-700 p-0 text-left align-middle shadow-2xl transition-all">
                                    <div className="p-6">
                                        <ExpenseModal />
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}