export XLA_FLAGS="--xla_cpu_multi_thread_eigen=false intra_op_parallelism_threads=1"
for task in fold8 mqar8 mqar32; do
  (for m in gru attn ssm_real ssm_phase fep; do python3 fep_attn.py $m $task 2500 0 2>&1 | tail -1; done) > res_$task.jsonl &
done
wait
