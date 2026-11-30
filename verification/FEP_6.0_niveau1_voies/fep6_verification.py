# Charge le noyau ../FEP_6.0_verification.py sous le nom fep6_verification.
import importlib.util, os
_p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'FEP_6.0_verification.py')
_spec = importlib.util.spec_from_file_location('_fep6_noyau', _p)
_m = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith('__')})
