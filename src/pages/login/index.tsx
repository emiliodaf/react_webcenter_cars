import logo from '../../assets/logo.svg'
import { Container } from '../../components/container'
import { Link } from 'react-router'
import { Input } from '../../components/input'
import { useForm } from 'react-hook-form'
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
  email: z.string().email("insira um email valido...").nonempty("o campo email é obrigatório"),
  password: z.string().nonempty("o campo password é obrigatório")
})

type FormData = z.infer<typeof schema>



export function Login() {

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
  resolver: zodResolver(schema),
  mode: "onChange"
})


  function onSubmit(data: FormData){
    console.log(data);
  }
 
  return (
  <Container>
    <div className='w-full min-h-screen flex justify-center items-center flex-col gap-4'>
      <Link to="/" className='mb-6 max-w-sm w-full'>
      <img src={logo} 
      alt="Logo"
      className='w-full'
       />
     </Link>

      <form className='bg-white max-w-xl w-full rounded-lg'
            onSubmit={handleSubmit(onSubmit)}
            >


        <Input type="email" 
               placeholder="Digite seu e-mail" 
               name="email"
               error={errors.email?.message}
               register={register}
               />

        </form>
         
      

   </div>
  </Container>
   
  )
}
