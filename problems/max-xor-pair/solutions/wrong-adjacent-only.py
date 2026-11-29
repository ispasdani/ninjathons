# Compares adjacent sorted elements only.
def find_maximum_xor(nums: list[int]) -> int:
  nums = sorted(nums)
  best = 0
  for i in range(len(nums) - 1):
      best = max(best, nums[i] ^ nums[i + 1])
  return best
