'use client'

import CheckoutWizard from '@/app/components/CheckoutWizard'
import { savePaymentMethod } from '@/app/redux/slices/cartSlice'
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { useDispatch, useSelector } from 'react-redux'

export default function PaymentPage() {
    const {
        handleSubmit,
        register,
        formState: { errors },
        setValue
    } = useForm()

    const router = useRouter()
    const dispatch = useDispatch()
    const { ShippingAddress, paymentMethod } = useSelector((state: any) => state.cart)

    useEffect(() => {
        if (ShippingAddress) {
            if (!ShippingAddress.address) {
                return router.push('/shipping')
            }
        }
        setValue('paymentMethod', paymentMethod)
    }, [setValue, ShippingAddress, paymentMethod, router])

    const submitHandler = ({
        paymentMethod
    }: {
        paymentMethod: any
    }) => {
        dispatch(
            savePaymentMethod(paymentMethod)
        )

        router.push('/placeorder')
    }

    return (
        <div>
            <CheckoutWizard activeStep={2} />
            <form
                className='mx-auto max-w-screen-md'
                onSubmit={handleSubmit(submitHandler)}
            >
                <h1 className='mb-4 text-xl'>
                    Payment Method
                </h1>
                {['PayPal', 'Stripe', 'CashOnDelivery'].map((payment) => (
                    <div key={payment} className='mb-4'>
                        <input
                            className='p-2 outline-none focus:ring-0'
                            id={payment}
                            type='radio'
                            value={payment}
                            {...register('paymentMethod', {
                                required: 'Please select payment method'
                            })}
                        />
                        <label
                            className='p-2'
                            htmlFor={payment}
                        >
                            {payment}
                        </label>
                    </div>
                ))}
                {errors.paymentMethod && (
                    <div
                        className='text-red-500'
                    >
                        {errors.paymentMethod.message}
                    </div>
                )}
                <div className='mb-4 flex justify-between'>
                    <button className='primary-button'>
                        Next
                    </button>
                </div>
            </form>
        </div>
    )
}