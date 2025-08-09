import * as React from 'react';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { useDispatch, useSelector } from 'react-redux';
import { notifyUser } from '../../Redux/todoSlice';

export default function SnackBar() {
    const dispatch = useDispatch()

const snackbar = useSelector((state)=> state?.todo?.snackbar)

  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    dispatch(notifyUser(null ))
    
  };

  return (
    <div>
      {/* <Button onClick={handleClick}>Open Snackbar</Button> */}
      <Snackbar open={snackbar} autoHideDuration={6000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity={snackbar?.type}
          variant="filled"
          sx={{ width: '100%' }}
        >
            {snackbar?.message}
        </Alert>
      </Snackbar>
    </div>
  );
}
